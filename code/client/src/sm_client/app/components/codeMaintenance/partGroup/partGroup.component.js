// LINT_TAG 9D1B602DDBB35723B7087732EF66BD0FB281D8DA09286FC52C50A8D23C9D1C0E
'use strict';
import template from './partGroup.html!text';
import controller from './partGroup.controller';

let partGroupComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupComponent;
