// LINT_TAG C066FC6824BBF37A886711CD808386A69E9AFB478A273379333A790DE9D06D63
'use strict';
import template from './itemMasterQuery.html!text';
import controller from './itemMasterQuery.controller';

let itemMasterQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default itemMasterQueryComponent;
