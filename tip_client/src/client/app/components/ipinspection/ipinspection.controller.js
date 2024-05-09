'use strict';
import $log from '../../../hiram-logger.js';
import ComponentController from '../components.controller';

class IpInspectionController extends ComponentController{

    constructor(name, dataService, $state, $stateParams, $q, ipInspection, doSync, $scope) {
        super(name, dataService, $state, $q, $scope);
        this.ipInspection = ipInspection;
        this.$stateParams = $stateParams;
        $log.info("IpInspection Constructor for[",name,"]");
        // if(doSync) {
        //     this.ipInspection.addIpData(dataService.getUser().getUserData());
        // }
    }

    dateToFrmtDate(dateObj) {
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            let frmtDate = (month + '/' + day + '/' + year);
            return frmtDate;
        } else {
            return null;
        }
    }
}

export default IpInspectionController;
