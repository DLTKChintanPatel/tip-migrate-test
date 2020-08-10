// LINT_TAG CC61B74F7D5BE5FA67F301E77A25E809BEC70D2D4763D7E8A0D1A5E9EC0EE472
'use strict';
class loggedInUsersDomain {
    constructor () {
        this.active = true;
        this.loggedInUsersListGridData = [];
        this.currentGridResults = [];
        this.showAllBu = true;
    }

    static factory () {
        return new loggedInUsersDomain();
    }
}

export default loggedInUsersDomain;