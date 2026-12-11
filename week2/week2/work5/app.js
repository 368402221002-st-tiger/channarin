function processOrder(callback) {
    const orderStatus = "จัดส่งสำเร็จแล้ว";

    callback(orderStatus);
}

processOrder(function(status) {
    console.log(`สถานะสินค้าของคุณ: ${status}`);
});
