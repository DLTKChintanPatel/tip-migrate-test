// LINT_TAG BBAF90E0960053D65260F4E0C11D637A27EEAB32581543E4F9E858F0ED5A2779
'use strict';
class loggedInUsersDomain {
    constructor () {
        this.active = true;
        this.loggedInUsersListGridData = [];
        this.currentGridResults = [];
        this.showAllBu = true;
        this.gridSettings = {};
        this.selectedRow = null;
    }

    static factory () {
        return new loggedInUsersDomain();
    }
}

export default loggedInUsersDomain;