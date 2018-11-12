// LINT_TAG C5FC745D7DDB80475FD4B01533593DDF3556CD4D80619C53F3D6FC73B144F688
'use strict';
import template from './caTypeRelDefectLocation.html!text';
import controller from './caTypeRelDefectLocation.controller';

let caTypeRelDefectLocationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caTypeRelDefectLocationComponent;