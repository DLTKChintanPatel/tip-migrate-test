// LINT_TAG 14E7049531D376DDF59879EBE4C745B352AF13B0AE6784E37BD00A07FD2C2B65
'use strict';
import $log from 'hlog';

class globalProductParametersCompanySetupService {
    constructor (dataService) {
        this.dataService = dataService;
    }

    static factory (dataService) {
        return new globalProductParametersCompanySetupService(dataService);
    }
}

globalProductParametersCompanySetupService.factory.$inject = ['dataService'];
export default globalProductParametersCompanySetupService;