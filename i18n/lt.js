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
            "first": "Pirmas",
            "last": "Paskutinis",
            "next": "Tolimesnis",
            "previous": "Ankstesnis"
        }
    },
    "autoFill": {
        "cancel": "Atšaukti",
        "fill": "Užpildykite visus <i>%d<\/i> langelius",
        "fillHorizontal": "Užpildykite ląsteles horizontaliai",
        "fillVertical": "Užpildykite langelius vertikaliai",
        "info": ""
    },
    "buttons": {
        "collection": "Nustatyti <span class=\"\\\">&lt;\\\/span&gt;<\/span>",
        "colvis": "Stulpelių matomumas",
        "colvisRestore": "Atkurti matomumą",
        "copy": "Kopijuoti",
        "copyKeys": "Norėdami nukopijuoti lentelės duomenis į sistemos mainų sritį, paspauskite Ctrl arba u2318 + C. <br \/> <br \/> Norėdami atšaukti, spustelėkite šį pranešimą arba paspauskite Esc.",
        "copySuccess": {
            "_": "%d eilučių nukopijuota į mainų sritį",
            "1": "1 eilutė nukopijuota į iškarpinę"
        },
        "copyTitle": "Nukopijuoti į iškarpinę",
        "csv": "CSV",
        "excel": "Excel",
        "pageLength": {
            "_": "Rodyti %d eilučių",
            "-1": "Rodyti visas eilutes"
        },
        "pdf": "PDF",
        "print": "Spausdinti"
    },
    "datetime": {
        "amPm": {
            "0": "am",
            "1": "pm"
        },
        "hours": "Valandos",
        "minutes": "Minutės",
        "months": {
            "0": "Sausis",
            "1": "Vasaris",
            "10": "Lapkritis",
            "11": "Gruodis",
            "2": "Kovas",
            "3": "Balandis",
            "4": "Gegužė",
            "5": "Birželis",
            "6": "Liepa",
            "7": "Rugpjūtis",
            "8": "Rugsėjis",
            "9": "Spalis"
        },
        "next": "Kitas",
        "previous": "Ankstesnis",
        "seconds": "Sekundės",
        "unknown": "nežinomas",
        "weekdays": {
            "0": "Sek",
            "1": "Pir",
            "2": "Ant",
            "3": "Tre",
            "4": "Ket",
            "5": "Pen",
            "6": "Šeš"
        }
    },
    "decimal": "",
    "editor": {
        "close": "Uždaryti",
        "create": {
            "button": "Papildyti",
            "submit": "Papildyti",
            "title": "Pridedamas naujas įrašas"
        },
        "edit": {
            "button": "Redaguoti",
            "submit": "Redaguoti",
            "title": "Paskelbti atnaujinimą"
        },
        "error": {
            "system": "Įvyko sistemos klaida (<a target=\"\\\" rel=\"\\ nofollow\" href=\"\\\">Daugiau informacijos&lt;\\\\\\\/a&gt;).&lt;\/\\\/a&gt;<\/a>"
        },
        "multi": {
            "info": "Pasirinktame lauke yra keli elementai su skirtingomis reikšmėmis. Norėdami pakeisti jų vertę, spustelėkite juos, kitaip jų numatytosios vertės bus išsaugotos.",
            "noMulti": "Šią reikšmę galima redaguoti atskirai – nepriklausomai nuo grupės.",
            "restore": "Anuliuoti pakeitimus",
            "title": "Laukas su keliomis reikšmėmis"
        },
        "remove": {
            "button": "Ištrinti",
            "confirm": {
                "_": "Ar tikrai norite ištrinti %d eilučių?",
                "1": "Ar tikrai norite ištrinti 1 eilutę?"
            },
            "submit": "Ištrinti",
            "title": "Pašalinimas"
        }
    },
    "emptyTable": "Lentelėje nėra duomenų",
    "info": "Rodomi įrašai nuo _START_ iki _END_ iš _TOTAL_ įrašų",
    "infoEmpty": "Rodomi įrašai nuo 0 iki 0 iš 0",
    "infoFiltered": "(atrinkta iš _MAX_ įrašų)",
    "infoPostFix": "",
    "infoThousands": "  ",
    "lengthMenu": "Rodyti _MENU_ įrašus",
    "loadingRecords": "Įkeliama...",
    "processing": "Apdorojama...",
    "search": "Ieškoti:",
    "searchBuilder": {
        "add": "Pridėti sąlygą",
        "button": {
            "_": "Užklausos kūrimas (%d)",
            "0": "Aktyvios užklausos"
        },
        "clearAll": "Išvalyti viską",
        "condition": "Būklė",
        "conditions": {
            "array": {
                "contains": "Sudėtyje yra",
                "empty": "Tuščia",
                "equals": "Yra lygus",
                "not": "Ne",
                "notEmpty": "Ne tuščias",
                "without": "Be"
            },
            "date": {
                "after": "Po to",
                "before": "Priešais",
                "between": "Tarp",
                "empty": "Tuščia",
                "equals": "Lygus",
                "not": "nėra",
                "notBetween": "Ne tarp",
                "notEmpty": "ne tuščias"
            },
            "number": {
                "between": "Tarp",
                "empty": "Tuščia",
                "equals": "Równy",
                "gt": "Didesnis nei",
                "gte": "Lygus arba didesnis nei",
                "lt": "Mažesnis nei",
                "lte": "Lygus arba mažesnis nei",
                "not": "nėra",
                "notBetween": "Ne tarp",
                "notEmpty": "Ne tuščia"
            },
            "string": {
                "contains": "Sudėtyje yra",
                "empty": "Tuščia",
                "endsWith": "Baigiasi val",
                "equals": "Yra lygus",
                "not": "Ne",
                "notContains": "Sudėtyje nėra",
                "notEmpty": "Ne tuščia",
                "notEndsWith": "Tai nesibaigia",
                "notStartsWith": "Tai neprasideda",
                "startsWith": "Jis prasideda nuo"
            }
        },
        "data": "Duomenys",
        "deleteTitle": "Valymas",
        "leftTitle": "Kairė",
        "logicAnd": "Ir",
        "logicOr": "Arba",
        "rightTitle": "Dešinė",
        "title": {
            "_": "Užklausos kūrimas (%d)",
            "0": "Aktyvios užklausos"
        },
        "value": "Reikšmė"
    },
    "searchPanes": {
        "clearMessage": "Išvalyti viską",
        "collapse": {
            "_": "Aktyvios grupės (%d)",
            "0": "Grupavimas"
        },
        "collapseMessage": "Išplėsti viską",
        "count": "Skaičiuoti",
        "countFiltered": "{shown} ({total})",
        "emptyPanes": "Paieškos skydelių nėra",
        "loadMessage": "Įkeliami paieškos skydeliai",
        "showMessage": "Rodyti viską",
        "title": "Aktyvūs filtrai"
    },
    "searchPlaceholder": "",
    "select": {
        "cells": {
            "_": "Pasirinkta %d langelių",
            "0": "",
            "1": "Pasirinktas %d langelis"
        },
        "columns": {
            "_": "Pasirinkta %d stulpelių",
            "0": "",
            "1": "Pasirinktas stulpelis %d"
        },
        "rows": {
            "_": "Pasirinkta %d eilučių",
            "0": "",
            "1": "Pasirinkta 1 eilutė"
        }
    },
    "stateRestore": {
        "button": {
            "create": "Sukurti stulpelį",
            "edit": "Atnaujinti",
            "remove": "Ištrinti",
            "statesList": "Išsaugotos būsenos",
            "statesRemoveAll": "Ištrinti visus stulpelius"
        },
        "create": {
            "title": "Sukurkite naują stulpelį"
        },
        "remove": {
            "button": "Ištrinti",
            "message": {
                "_": "Ar tikrai norite ištrinti %s?"
            },
            "title": "Ištrinti stulpelį"
        }
    },
    "thousands": "  ",
    "zeroRecords": "Įrašų nerasta"
};
}));
