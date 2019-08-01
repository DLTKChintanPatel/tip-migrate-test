// LINT_TAG 2D9C1AF8F1DCB08CDBAF720A1ACD465C9824251F0F42C29ABEB3032115B7ACC1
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

    getSegmentTypeList(lang) {
        let elementTypes = [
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
            { "id": 'customDataCalculation', "name": lang.CUSTOM_DATA_CALCULATION }
        ];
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
