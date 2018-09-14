// LINT_TAG 34096C5E0E7CA7CC49A89BB5ED178F4538D5BB055CCB51649BED6D703146127B
'use strict';

import template from './contractToProgramRelationQuery.html!text';
import controller from './contractToProgramRelationQuery.controller';

let contractToProgramRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default contractToProgramRelationQueryComponent;