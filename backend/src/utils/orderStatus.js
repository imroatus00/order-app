export const ORDER_STATUS = {
    MENUNGGU_PEMBAYARAN: 'menunggu_pembayaran',
    DIBAYAR: 'dibayar',
    DIPROSES: 'diproses',
    SIAP_KIRIM: 'siap_kirim',
    SELESAI: 'selesai',
    DIBATALKAN: 'dibatalkan',
};

export const PAYMENT_STATUS = {
    BELUM_DIBAYAR: 'belum_dibayar',
    DIBAYAR: 'dibayar',
};

export const ORDER_SOURCE = { ONLINE: 'online', OFFLINE: 'offline' };

// Urutan yang boleh dijalani admin (sama dengan NEXT_STATUS di frontend)
export const NEXT_STATUS = {
    dibayar: 'diproses',
    diproses: 'siap_kirim',
    siap_kirim: 'selesai',
};

export const ALL_STATUSES = Object.values(ORDER_STATUS);
export const DELETABLE_STATUSES = [ORDER_STATUS.SELESAI, ORDER_STATUS.DIBATALKAN];

// Mengembalikan pesan error (string) kalau perubahan tidak boleh, atau null kalau boleh
export function checkStatusChange(order, newStatus) {
    if (!ALL_STATUSES.includes(newStatus) || newStatus === ORDER_STATUS.MENUNGGU_PEMBAYARAN) {
        return 'Status tidak dikenal.';
    }
    if (order.status === ORDER_STATUS.DIBATALKAN) {
        return 'Pesanan yang sudah dibatalkan tidak bisa diubah.';
    }
    if (order.status === newStatus) {
        return 'Status pesanan sudah sama.';
    }
    if (newStatus === ORDER_STATUS.DIBATALKAN) {
        if (order.status === ORDER_STATUS.SELESAI) {
        return 'Pesanan yang sudah selesai tidak bisa dibatalkan.';
        }
        return null;
    }
    if (order.paymentStatus !== PAYMENT_STATUS.DIBAYAR) {
        return 'Konfirmasi pembayaran dulu sebelum mengubah status.';
    }
    if (NEXT_STATUS[order.status] !== newStatus) {
        return 'Urutan status tidak valid.';
    }
    return null;
}

export const canDeleteOrder = (order) =>
  order.source === ORDER_SOURCE.OFFLINE || DELETABLE_STATUSES.includes(order.status);