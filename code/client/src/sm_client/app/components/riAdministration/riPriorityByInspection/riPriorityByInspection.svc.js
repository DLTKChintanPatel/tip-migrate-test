// LINT_TAG 779E49C2AF2BADC0DB334C1BBFCD7DDE773220B091D007AF403E3CC352F8C279
'use strict';

class RiPriorityByInspectionService {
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
            { "id": 'datetime', "name": lang.DATE_AND_TIME },
            { "id": 'input', "name": lang.TEXT_FIELD },
            { "id": 'number', "name": lang.NUMERIC_FIELD },
            { "id": 'textarea', "name": lang.TEXT_BOX },
            { "id": 'attachmentbarWithTextarea', "name": lang.TEXT_BOX_WITH_ATTACHMENT },
            { "id": 'dropdown', "name": lang.DROPDOWN_SELECT },
            { "id": 'timeControlled', "name": lang.TIME_CONTROLLED },
            { "id": 'sectionHeader', "name": lang.SECTION_HEADER },
            { "id": 'radiogroup', "name": lang.RADIO_SELECT }
        ]
        return elementTypes;
    }
    
    static factory ( dataService ) {
        // http://www.sitepoint.com/writing-angularjs-apps-using-es6/
        return new RiPriorityByInspectionService( dataService );
    }
}

RiPriorityByInspectionService.factory.$inject = [ 'dataService' ];
export default RiPriorityByInspectionService;
