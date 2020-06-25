// LINT_TAG B0262ED071D9A54F78609CFCB0A58186D56AAC212664A91BE5935DE4AF0879A5
'use strict';

class TestInspectDomain {
    constructor() {
        this.currentTestInspection = {};
    }

    static factory () {
        return new TestInspectDomain();
    }
}

export default TestInspectDomain;
