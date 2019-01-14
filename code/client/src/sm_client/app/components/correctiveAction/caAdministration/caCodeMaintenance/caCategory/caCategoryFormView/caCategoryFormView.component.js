// LINT_TAG DF5567E4FDBB1F85B83E6835F6F4414EAFC102568372E48177696BCCE8AFA020
'use strict';
import template from './caCategoryFormView.html!text';
import controller from './caCategoryFormView.controller';

let caCategoryFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default caCategoryFormViewComponent;
