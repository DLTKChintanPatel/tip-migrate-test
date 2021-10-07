// LINT_TAG 33C2D0B8017A9201069ADE03BD3FDAA067D40AD43D7130338D7227D6C335E6B6
'use strict';

import { result } from "lodash";

class ChangeManagementService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getCmAuxiliaryData ( params ) {
        return this.dataService.getCmAuxiliaryData( params ).then( result => result.data );
    }

    getAllCustomElements(params) {
        return this.dataService.getAllCustomElements(params).then(result => result.data);
    }

    getMemoText(params) {
        return this.dataService.getMemoText(params).then(result => result.data);
    }

    updateRecordsToElementsRelation(params) {
        return this.dataService.updateRecordsToElementsRelation(params).then(result => result.data);
    }

    getCmData(params) {
        return this.dataService.getCmData(params).then(result => result.data);
    }

    getSavedCustomElementData(params) {
        return this.dataService.getSavedCustomElementData(params).then(result => result.data);
    }

    saveCustomElementDataForCm(params) {
        return this.dataService.saveCustomElementDataForCm(params).then(result => result.data);
    }

    getCmTypeListGridColumns(lang) {
        let columns = [
            {
                "alignment": 'center',
                "dataField": 'type',
                "caption":   lang.CM_TYPE
            },
            {
                "alignment": 'center',
                "dataField": 'typeDesc',
                "caption":   lang.TYPE_DESC
            },
            {
                "alignment": 'center',
                "dataField": 'cmStyle',
                "caption":   lang.CM_STYLE
            },
            {
                "alignment": 'center',
                "dataField": 'businessUnit',
                "caption":   lang.BUSINESS_UNIT
            }
        ];
        return columns;
    }

    getCmTypesToCreate() {
        let userData = this.dataService.getUser().getUserData();
        let params = {
            "businessUnit": userData.businessUnit
        };

        return this.dataService.getCmTypesToCreate(params).then(result => result.data);
    }

    //TODO: This is dummy service method which is now being used to fetch all the types while creating cm, once TWJ-5820 being implemneted, the previous end point will be used and this will possibly be removed
    getCmTypeList() {
        let userData = this.dataService.getUser().getUserData();
        let params = {
            "businessUnit": userData.businessUnit
        };

        return this.dataService.getCmTypeList(params).then(result => result.data);
    }

    saveOrUpdateCmRecord(params) {
        return this.dataService.saveOrUpdateCmRecord(params).then(result => result.data);
    }

    processToNextStatus(params) {
        return this.dataService.processToNextCMStatus(params).then(result => result.data);
    }

    reverseCmRecord(params) {
        return this.dataService.reverseCmRecord(params).then(result => result.data);
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ChangeManagementService( dataService );
    }
}

ChangeManagementService.factory.$inject = [ 'dataService' ];
export default ChangeManagementService;
