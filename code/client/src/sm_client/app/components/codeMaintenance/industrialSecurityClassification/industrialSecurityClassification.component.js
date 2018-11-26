// LINT_TAG 6F52EC79AE5799F251F26997CD4BE139596FC992267A24BFF5380FA2D5C0A175
'use strict';
import template from './industrialSecurityClassification.html!text';
import controller from './industrialSecurityClassification.controller';

let industrialSecurityClassificationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default industrialSecurityClassificationComponent;
