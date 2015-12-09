/**
 * Created by cmorton on 12/7/15.
 */
'use strict';
import $log from 'hlog';

class ComponentController {

    constructor(user){
        USERSERVICE.put(this,userService);
    }

    getUserService(){
        return USERSERVICE.get(this);
    }


}

export default ComponentController;
