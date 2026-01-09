var express = require('express');
var router = express.Router();

router.get ("/mahasiswa",function (req, res, next){
    res.render ("mahasiswa_view",{
        nama: "via",
        kelas: "MI.03",
        alamat: "kembang tanjong"
    });
});

module.exports = router;