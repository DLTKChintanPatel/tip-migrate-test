'use strict';
import $log from 'hlog';

class NcSerialNumbersAssignController {
    constructor($log, $state) {
        this.name = 'ncSerialNumbersAssign';
        this.$log = $log;
        this.$state = $state;

        this.currentPage = 0;
        this.pageSize = 50;
        this.allSelected = false;

        this.serialNumberList = [
        {
            SerialNumber: '123045678911243101',
            Selected: true
        },
        {
            SerialNumber: '123045678911243102',
            Selected: false
        },
        {
            SerialNumber: '123045678911243103',
            Selected: false
        },
        {
            SerialNumber: '123045678911243104',
            Selected: false
        },
        {
            SerialNumber: '123045678911243105',
            Selected: false
        },
        {
            SerialNumber: '123045678911243106',
            Selected: false
        },
        {
            SerialNumber: '123045678911243107',
            Selected: false
        },
        {
            SerialNumber: '123045678911243108',
            Selected: false
        },
        {
            SerialNumber: '123045678911243109',
            Selected: false
        },
        {
            SerialNumber: '123045678911243110',
            Selected: false
        },
        {
            SerialNumber: '123045678911243111',
            Selected: false
        },
        {
            SerialNumber: '123045678911243112',
            Selected: false
        },
        {
            SerialNumber: '123045678911243113',
            Selected: true
        },
        {
            SerialNumber: '123045678911243114',
            Selected: true
        },
        {
            SerialNumber: '123045678911243115',
            Selected: false
        },
        {
            SerialNumber: '123045678911243116',
            Selected: false
        },
        {
            SerialNumber: '123045678911243117',
            Selected: false
        },
        {
            SerialNumber: '123045678911243118',
            Selected: false
        },
        {
            SerialNumber: '123045678911243119',
            Selected: false
        },
        {
            SerialNumber: '123045678911243120',
            Selected: false
        },
        {
            SerialNumber: '123045678911243121',
            Selected: false
        },
        {
            SerialNumber: '123045678911243122',
            Selected: false
        },
        {
            SerialNumber: '123045678911243123',
            Selected: false
        },
        {
            SerialNumber: '123045678911243124',
            Selected: false
        },
        {
            SerialNumber: '123045678911243125',
            Selected: false
        },
        {
            SerialNumber: '123045678911243126',
            Selected: false
        },
        {
            SerialNumber: '123045678911243127',
            Selected: false
        },
        {
            SerialNumber: '123045678911243128',
            Selected: false
        },
        {
            SerialNumber: '123045678911243129',
            Selected: false
        },
        {
            SerialNumber: '123045678911243130',
            Selected: false
        },
        {
            SerialNumber: '123045678911243131',
            Selected: false
        },
        {
            SerialNumber: '123045678911243132',
            Selected: false
        },
        {
            SerialNumber: '123045678911243133',
            Selected: false
        },
        {
            SerialNumber: '123045678911243134',
            Selected: false
        },
        {
            SerialNumber: '123045678911243135',
            Selected: false
        },
        {
            SerialNumber: '123045678911243136',
            Selected: false
        },
        {
            SerialNumber: '123045678911243137',
            Selected: false
        },
        {
            SerialNumber: '123045678911243138',
            Selected: false
        },
        {
            SerialNumber: '123045678911243139',
            Selected: false
        },
        {
            SerialNumber: '123045678911243140',
            Selected: false
        },
        {
            SerialNumber: '123045678911243141',
            Selected: false
        },
        {
            SerialNumber: '123045678911243142',
            Selected: false
        },
        {
            SerialNumber: '123045678911243143',
            Selected: false
        },
        {
            SerialNumber: '123045678911243144',
            Selected: false
        },
        {
            SerialNumber: '123045678911244145',
            Selected: false
        },
        {
            SerialNumber: '123045678911244146',
            Selected: false
        },
        {
            SerialNumber: '123045678911244147',
            Selected: false
        },
        {
            SerialNumber: '123045678911244148',
            Selected: false
        },
        {
            SerialNumber: '123045678911244149',
            Selected: false
        },
        {
            SerialNumber: '123045678911244150',
            Selected: false
        },
        {
            SerialNumber: '123045678911244151',
            Selected: false
        },
        {
            SerialNumber: '123045678911244152',
            Selected: false
        },
        {
            SerialNumber: '123045678911244153',
            Selected: false
        },
        {
            SerialNumber: '123045678911244154',
            Selected: false
        },
        {
            SerialNumber: '123045678911244155',
            Selected: false
        },
        {
            SerialNumber: '123045678911244156',
            Selected: false
        },
        {
            SerialNumber: '123045678911244157',
            Selected: false
        },
        {
            SerialNumber: '123045678911244158',
            Selected: false
        }
        ];


    }// end of constructor
    numberOfPages() {
        $log.debug('number of pages called');
        return Math.ceil(this.serialNumberList.length / this.pageSize);
    }

    onclickAllSerialNumbers() {
        $log.info('Select All Numbers Onclick');
        this.allSelected = !this.allSelected;
        this.serialNumberList.forEach(function (element) {
            element.Selected = this.allSelected;
        }, this);
    }

    onclickCancel() {
        $log.info('Create NC Cancel Onclick');
        this.$state.go("app.nonconformance.nclist");
    }

    onclickCreateNC(selecteditems) {
        $log.info('Create NC Cancel Onclick');
        for (var i = this.serialNumberList.length - 1; i >= 0; i--) {
            if (this.serialNumberList[i].Selected) {
                //add to selected list to create Noncon.
                this.serialNumberList.splice(i, 1);
            }
        }
        this.$state.go("app.nonconformance.nccreate");
    }
}


export default NcSerialNumbersAssignController;
