// LINT_TAG 93DD49C366584D56D7F7B07FDB5C351B2832B51CFBA9B674667B2DD3648EB1B9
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
