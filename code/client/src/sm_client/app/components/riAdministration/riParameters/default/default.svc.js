// LINT_TAG 8F079DADC1CFB02C593A1431A8E480B6C3F86FD19BAFEFDDF26382E977AD8B8E
'use strict';

class DefaultService {
    constructor(dataService) {
        this.dataService = dataService;
    }

    static factory(dataService) {
        return new DefaultService(dataService);
    }
}

DefaultService.factory.$inject = ['dataService'];
export default DefaultService;
