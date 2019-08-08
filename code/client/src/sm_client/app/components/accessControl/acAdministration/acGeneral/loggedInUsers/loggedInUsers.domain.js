// LINT_TAG 305DA19DB68F1611EBD5EA2FDF397AD8DBB7E69A938071D511C763ED558A4A8E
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