// LINT_TAG B647E354521B0431BDA1D293FD3870BFB1373F12869CAF6C6A768EAD902BA090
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