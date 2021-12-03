// LINT_TAG B136FDF29532A56BD6ACFDB149C0FDD28587BD0AA4AD2C270936C0615F51D69A
'use strict';

class DataSegmentService {
    constructor ( dataService ) {
        this.dataService = dataService;
    }

    getCustomElementByPk(params) {
        return this.dataService.getCustomElementByPk(params).then(result => result.data);
    }

    createOrUpdateCustomElement(params) {
        return this.dataService.createOrUpdateCustomElement(params).then(result => result.data);
    }

    deleteCustomElement(params) {
        return this.dataService.deleteCustomElement(params).then(result => result.data);
    }

    reactivateCustomElement(params) {
        return this.dataService.reactivateCustomElement(params).then(result => result.data);
    }

    getSegmentTypeList(lang, fromEngr) {
        let elementTypes = fromEngr === true ? [
            { "id": 'checkbox', "name": lang.CHECK_BOX },
            { "id": 'date', "name": lang.DATE },
            { "id": 'input', "name": lang.TEXT_FIELD },
            { "id": 'number', "name": lang.NUMERIC_FIELD },
            { "id": 'dropdown', "name": lang.DROPDOWN_SELECT }
        ] : [
            { "id": 'checkbox', "name": lang.CHECK_BOX },
            { "id": 'date', "name": lang.DATE },
            { "id": 'datetimewithstamp', "name": lang.DATE_AND_TIME },
            { "id": 'input', "name": lang.TEXT_FIELD },
            { "id": 'number', "name": lang.NUMERIC_FIELD },
            { "id": 'textarea', "name": lang.TEXT_BOX },
            { "id": 'attachmentbarWithTextarea', "name": lang.TEXT_BOX_WITH_ATTACHMENT },
            { "id": 'dropdown', "name": lang.DROPDOWN_SELECT },
            { "id": 'timeControlled', "name": lang.TIME_CONTROLLED },
            { "id": 'sectionHeader', "name": lang.SECTION_HEADER },
            { "id": 'radiogroup', "name": lang.RADIO_SELECT },
            { "id": 'timeLapseEvent', "name": lang.TIME_LAPSE_EVENT },
            { "id": 'spcDataEntry', "name": lang.SPC_DATA_ENTRY },
            { "id": 'customDataCalculation', "name": lang.CUSTOM_DATA_CALCULATION },
            { "id": 'recordAsset', "name": lang.RECORD_ASSET_NUMBER_FAMILY },
            { "id": 'receiverInterface', "name": lang.RECEIVER_INTERFACE }
        ];
        elementTypes.sort((a, b) => a.name.localeCompare(b.name));
        return elementTypes;
    }

    getPieceSegmentTypeList(lang) {
        let elementTypes = [
            { "id": 'checkbox', "name": lang.CHECK_BOX },
            { "id": 'date', "name": lang.DATE },
            { "id": 'datetimewithstamp', "name": lang.DATE_AND_TIME },
            { "id": 'input', "name": lang.TEXT_FIELD },
            { "id": 'number', "name": lang.NUMERIC_FIELD },
            { "id": 'dropdown', "name": lang.DROPDOWN_SELECT }
        ];
        elementTypes.sort((a, b) => a.name.localeCompare(b.name));
        return elementTypes;
    }

    // changing elementType from datetime to datetimewithstamp to use tipqaui to enable stamp functionality
    updateElementType(customElements) {
        customElements.forEach(element => {
            if (element.elementType == 'datetime') {
                element.elementType = 'datetimewithstamp';
            }
        });
    }

    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new DataSegmentService( dataService );
    }
}

DataSegmentService.factory.$inject = [ 'dataService' ];
export default DataSegmentService;
