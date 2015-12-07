'use strict';
import $log from 'hlog';

class NcSerialNumberListController {
    constructor($log, $state) {
        this.name = 'ncSerialNumberList';
        this.$log = $log;
        this.$state = $state;

        this.currentPage = 0;
        this.pageSize = 50;

        this.serialNumberList = [
        {
            SerialNumber: '123045678911243101'
        },
        {
            SerialNumber: '123045678911243102'
        },
        {
            SerialNumber: '123045678911243103'
        },
        {
            SerialNumber: '123045678911243104'
        },
        {
            SerialNumber: '123045678911243105'
        },
        {
            SerialNumber: '123045678911243106'
        },
        {
            SerialNumber: '123045678911243107'
        },
        {
            SerialNumber: '123045678911243109'
        },
        {
            SerialNumber: '123045678911243109'
        },
        {
            SerialNumber: '123045678911243110'
        }
        ];
    }// end of constructor

    numberOfPages() {
        $log.debug('number of pages called');
        return Math.ceil(this.serialNumberList.length / this.pageSize);
    }

    onclickShowHeader(selecteditems) {
        $log.debug('Show Header Onclick');
        this.$state.go("app.nonconformance.ncheader");
    }

    onclickNonconformance(selecteditems) {
        $log.debug('nonconformance Onclick');
        this.$state.go("app.nonconformance.nccreate");
    }
}


export default NcSerialNumberListController;
