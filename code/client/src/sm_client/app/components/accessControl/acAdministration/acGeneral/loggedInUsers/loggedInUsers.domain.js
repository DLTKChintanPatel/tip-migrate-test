// LINT_TAG 35B3BD18A5050E108EA7362B438BB9982E027183EDF21267AAE56D0E48FEFCB
'use strict';
class loggedInUsersDomain {
    constructor () {
        this.active = true;
        this.loggedInUsersListGridData = [];
        this.showAllBu = true;
    }

    static factory () {
        return new loggedInUsersDomain();
    }
}

export default loggedInUsersDomain;