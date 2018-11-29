// LINT_TAG 3F1320ACFD65DF777097627338DE1FE06523D10EC8CDD52401302C5F5C2C3C52
'use strict';

class RiMaintainLocByInspectionService {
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
        return new RiMaintainLocByInspectionService( dataService );
    }
}

RiMaintainLocByInspectionService.factory.$inject = [ 'dataService' ];
export default RiMaintainLocByInspectionService;
