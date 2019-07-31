// LINT_TAG 72B90FF891ED3350D5E31E6AD9431607CA0BF2AD18B3ACD180D7A8510C773DAE
'use strict';
class loggedInUsersDomain {
    constructor () {
        this.active = true;
        this.loggedInUsersListGridData = [];
    }

    static factory () {
        return new loggedInUsersDomain();
    }
}

export default loggedInUsersDomain;