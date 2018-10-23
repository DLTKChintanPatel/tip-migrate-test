// LINT_TAG 58DEE08776621D65C23243A9761AF945D8CD326CA42ACC4680F9D768B6E85329
'use strict';
import template from './locationCodeQuery.html!text';
import controller from './locationCodeQuery.controller';

let locationCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default locationCodeQueryComponent;
