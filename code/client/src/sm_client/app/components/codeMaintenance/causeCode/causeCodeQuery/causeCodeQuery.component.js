// LINT_TAG F7B4A9E49BAB7CB62DE5873EFBABE76F71A35757ED95A6CBA0E3F1F34EB119A4
'use strict';
import template from './causeCodeQuery.html!text';
import controller from './causeCodeQuery.controller';

let causeCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default causeCodeQueryComponent;
