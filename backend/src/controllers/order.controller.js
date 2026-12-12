import { prisma } from '../lib/prisma.js';
import { AppError } from '../middlewares/errorHandler.js';
import { buildLines, createOrderRecord } from '../utils/orderBuilder.js';
import { buildHistory, orderTotal } from '../utils/mappers.js';

export const createOrder = async (req, res) => {
    const { items, ...form } = req.validated;
    const lines = await buildLines(items);

    const { order, total } = await createOrderRecord({
        lines,
        payment: { status: 'belum_dibayar' },
        data: {
        sumber: 'online',
        namaPelanggan: form.customerName,
        nomorPonsel: form.phone,
        metodePengambilan: form.pickupMethod,
        alamatPengiriman: form.pickupMethod === 'ojek_online' ? form.address : '',
        catatan: form.note,
        },
    });

    res.status(201).json({
        data: { id: String(order.id), orderCode: order.kode, status: order.status, total },
    });
};

export const trackOrder = async (req, res) => {
    const code = req.params.code.trim().toUpperCase();
    const order = await prisma.pesanan.findUnique({
        where: { kode: code },
        include: { item: true, pembayaran: true, riwayat: true },
    });
    if (!order) throw new AppError(404, 'Kode pesanan tidak ditemukan.');

    res.json({
        data: {
        id: String(order.id),
        orderCode: order.kode,
        status: order.status,
        paymentStatus: order.pembayaran?.status === 'dibayar' ? 'dibayar' : 'belum_dibayar',
        total: orderTotal(order),
        pickupMethod: order.metodePengambilan,
        items: order.item.map((i) => ({
            menuId: String(i.menuId),
            name: i.namaMenu,
            qty: i.jumlah,
            price: Number(i.hargaSatuan),
        })),
        history: buildHistory(order),
        },
    });
};