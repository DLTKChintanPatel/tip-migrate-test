// LINT_TAG C610FDE7B40C570493D06D57936EE91BE9AAD1E58E15DBDFABCAABDD70010CBC
'use strict';
import template from './factoryCodeQuery.html!text';
import controller from './factoryCodeQuery.controller';

let factoryCodeQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeQueryComponent;
