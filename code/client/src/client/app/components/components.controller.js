/**
 * Created by cmorton on 12/7/15.
 */
'use strict';
import $log from 'hlog';


const USERSERVICE = new WeakMap();
class ComponentController {

    constructor(userService){
        USERSERVICE.put(this,userService);
    }

    getUserService(){
        return USERSERVICE.get(this);
    }


}

export default ComponentController;
