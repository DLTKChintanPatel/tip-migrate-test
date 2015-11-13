'use strict';

class UserCtrl {
	constructor (userSvc) {
    this.userSvc = userSvc;
    this.init();
  }

    init () {
      this.userSvc.getUsers().then(users => {
        this.users = users;
        $log.debug(users);
      });
    }
}

UserCtrl.$inject = ['userSvc'];

export { UserCtrl };
