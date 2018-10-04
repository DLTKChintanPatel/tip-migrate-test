// LINT_TAG 3F25CC7BD58949670C6190B0B0B5BAE9449135173E0BD2B4F7E8F596057D9D8E
'use strict';
import template from './standardClosureFormView.html!text';
import controller from './standardClosureFormView.controller';

let standardClosureFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardClosureFormViewComponent;
