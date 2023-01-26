'use strict';
import template from './ipInspectIdent.html!text';
import controller from './ipInspectIdent.controller';

let ipInspectIdentComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipInspectIdentComponent;
