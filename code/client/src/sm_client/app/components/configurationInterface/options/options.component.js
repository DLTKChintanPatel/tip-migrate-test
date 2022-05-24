// LINT_TAG C728D57A115A6E933E0CB306D70E42322151E41AE5E8B7B06016AE8AA999A38D
'use strict';

import template from './options.html-modified.js';
import controller from './options.controller';

let optionsComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default optionsComponent;