// LINT_TAG 856B214766A18F7F2265F6BECC527DA92BCA59464807B54DF3EA9D418A8FD3D1
'use strict';
import template from './caCategory.html!text';
import controller from './caCategoryState.controller';

let caCategoryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caCategoryComponent;