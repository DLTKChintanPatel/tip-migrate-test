// LINT_TAG BDBA65045DC122D67020316A7C113ACCE008B3A21F8B547024D953683E6A162
'use strict';

import template from './acSecurityGroupSecurityView.html!text';
import controller from './acSecurityGroupSecurityView.controller';

let acSecurityGroupSecurityViewComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default acSecurityGroupSecurityViewComponent;