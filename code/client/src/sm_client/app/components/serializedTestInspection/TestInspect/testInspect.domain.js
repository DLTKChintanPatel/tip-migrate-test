// LINT_TAG 3ED38BDF0E8C75602340973D4F31869867938A7335F2866C35ABD64FAB277AD6
'use strict';

class TestInspectDomain {
    constructor() {
        this.currentTestInspection = {};
        this.allAttachmentBarSettings = [];
    }

    static factory () {
        return new TestInspectDomain();
    }
}

export default TestInspectDomain;
