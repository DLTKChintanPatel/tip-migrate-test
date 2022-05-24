// LINT_TAG F71837AD0431A8971822DF36DED9E1C6796D6DB8BE12E8A62D7E6572CDA9FB06
'use strict';
import template from './tmTrainingMethod.html-modified.js';
import controller from './tmTrainingMethod.controller';

let tmTrainingMethodComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default tmTrainingMethodComponent;