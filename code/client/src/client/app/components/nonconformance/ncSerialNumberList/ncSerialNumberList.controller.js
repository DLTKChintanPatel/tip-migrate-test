'use strict';
import $log from 'hlog';

class NcSerialNumberListController {

    constructor($log) {
        this.name = 'ncSerialNumberList';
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
        location.href = '#app/ncshowheader';
    }

    onclickNonconformance(selecteditems) {
        $log.debug('nonconformance Onclick');
        location.href = '#app/nccreate';
    }
}


export default NcSerialNumberListController;
