// LINT_TAG 16D22037BBEF61CFD9449FB56290B6C57A7400B358CA7FE318B0EE75A29661B2
'use strict';
import template from './programCode.html!text';
import controller from './programCode.controller';

let programCodeComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeComponent;