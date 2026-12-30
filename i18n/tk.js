(function( factory ) {
	if ( typeof define === 'function' && define.amd ) {
		// AMD
		define( [], factory);
	}
	else if ( typeof exports === 'object' ) {
		// CommonJS
		module.exports = factory();
	}
	// No browser loader - use JSON, ESM, CJS or AMD
}
(function() {
    return {
    "aria": {
        "paginate": {
            "first": "Birinji",
            "last": "Soňky",
            "next": "Indiki",
            "previous": "Öňki"
        }
    },
    "autoFill": {
        "fill": "Doldurmak",
        "info": ""
    },
    "datetime": {
        "hours": "Sagat",
        "minutes": "minut",
        "next": "Indiki",
        "previous": "Öňki",
        "seconds": "sekund",
        "weekdays": {
            "0": "Ýek",
            "1": "Duş",
            "2": "Siş",
            "3": "Çar",
            "4": "Pen",
            "5": "Ann",
            "6": "Şen"
        }
    },
    "decimal": "",
    "editor": {
        "close": "Ýapmak",
        "create": {
            "button": "Täze"
        }
    },
    "emptyTable": "Maglumat ýok",
    "info": "Jemi _TOTAL_ ýazgydan _START_ -den _END_  çenli ýazgylar",
    "infoEmpty": "Jemi 0 ýazgydan 0 -den 0  çenli ýazgylar",
    "infoPostFix": "",
    "lengthMenu": "_MENU_ ýazgyny görkezmek",
    "loadingRecords": "Ýüklenýär",
    "processing": "Işlenýär",
    "search": "Gözleg",
    "searchPlaceholder": "",
    "select": {
        "cells": {
            "0": ""
        },
        "columns": {
            "0": ""
        },
        "rows": {
            "0": ""
        }
    },
    "zeroRecords": "Maglumat tapylmady"
};
}));
