// LINT_TAG D76579F1C9DECFA49D001B5EDED1449CF0D1FF7318F0B2922BD62D6FFCA58A6E
'use strict';
import template from './standardClosure.html!text';
import controller from './standardClosure.controller';

let standardClosureComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardClosureComponent;