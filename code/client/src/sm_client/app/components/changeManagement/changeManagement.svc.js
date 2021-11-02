// LINT_TAG 7C95525FCFC3ECBD115A94985481753B43519F8290C3B41B7FE9E60AD10163EB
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

    reassignCmRecord(params) {
        return this.dataService.reassignCmRecord(params).then(result => result.data);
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
                "dataField": 'cmStyleLabel',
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

    getCmProcessReportTypeList(params) {
        return this.dataService.getCmProcessReportList(params).then(result => result.data);
    }

    getCmTypeToRptTypeRelList(params) {
        return this.dataService.getCmTypeToRptTypeRelList(params).then(result => result.data);
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new ChangeManagementService( dataService );
    }
}

ChangeManagementService.factory.$inject = [ 'dataService' ];
export default ChangeManagementService;
