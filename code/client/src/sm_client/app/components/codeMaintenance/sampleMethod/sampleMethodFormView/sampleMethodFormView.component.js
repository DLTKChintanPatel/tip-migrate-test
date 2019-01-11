// LINT_TAG 90B37DAE5DE14CF73C8D0F78B6415C5BF03D0DBCF7AF80263CDDADFAB46D4074
'use strict';
import template from './sampleMethodFormView.html!text';
import controller from './sampleMethodFormView.controller';

let sampleMethodFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sampleMethodFormViewComponent;
