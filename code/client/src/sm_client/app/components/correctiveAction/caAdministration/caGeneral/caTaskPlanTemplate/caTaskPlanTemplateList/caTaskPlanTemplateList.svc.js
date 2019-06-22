// LINT_TAG ED6916A9051DC3A81DC0A1DAF3A57C33581C5D5E33608D40D119BC574ED240DE
'use strict';
import $log from 'hlog';

class caTaskPlanTemplateListService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new caTaskPlanTemplateListService(dataService);
    }
}

caTaskPlanTemplateListService.factory.$inject = ['dataService'];
export default caTaskPlanTemplateListService;
