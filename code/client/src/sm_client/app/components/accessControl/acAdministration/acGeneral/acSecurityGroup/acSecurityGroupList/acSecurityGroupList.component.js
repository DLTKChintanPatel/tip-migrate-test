// LINT_TAG 42C5687F5EEFDC2546D16E44DDDAE532529552AFB447699E21A6532E8D73DF90
'use strict';

import template from './acSecurityGroupList.html!text';
import controller from './acSecurityGroupList.controller';

let acSecurityGroupListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupListComponent;