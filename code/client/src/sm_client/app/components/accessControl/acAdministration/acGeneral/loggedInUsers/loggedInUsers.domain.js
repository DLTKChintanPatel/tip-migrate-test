// LINT_TAG 72B90FF891ED3350D5E31E6AD9431607CA0BF2AD18B3ACD180D7A8510C773DAE
'use strict';
import $log from 'hlog';

const MO = new WeakMap();
class loggedInUsersDomain {
    constructor () {
        MO.set( this, {} );

        this.active = true;
        this.loggedInUsersListGridData = [
            {
                "loginId" : "1",
                "machine": "DESKTOP-123",
                "connectTime": "24.07.2019 3:21",
                "businessUnit": "DEM",
                "lastActive": "24.07.2019 3:21"
            },
            {
                "loginId" : "2",
                "machine": "DESKTOP-456",
                "connectTime": "24.07.2019 3:21",
                "businessUnit": "DEM",
                "lastActive": "24.07.2019 3:21"
            },
            {
                "loginId" : "3",
                "machine": "DESKTOP-789",
                "connectTime": "24.07.2019 3:21",
                "businessUnit": "DEM",
                "lastActive": "24.07.2019 3:21"
            }
        ];
    }

    static factory () {
        return new loggedInUsersDomain();
    }
}

export default loggedInUsersDomain;