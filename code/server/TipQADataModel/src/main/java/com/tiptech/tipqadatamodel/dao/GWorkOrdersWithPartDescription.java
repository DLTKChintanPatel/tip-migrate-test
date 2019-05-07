// LINT_TAG C6AC22850E021A9E90378A173F76F078460B6FCF355943A9B1DDB8B69A52EE69
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.sql.Date;
import java.sql.Timestamp;
import java.util.Objects;

public class GWorkOrdersWithPartDescription extends GWorkOrders {
    @Getter
    @Setter
    private String partDescription;

    GWorkOrdersWithPartDescription(Object[] el) {
        setWorkOrder((String) el[0]);
        setGWorkOrdersPk(((BigDecimal) el[1]).longValue());
        setPartNumber((String) el[2]);
        setPartDescription((String) el[3]);
        setOrderQty(BigDecimal.valueOf((Double) el[4]));
        if (!Objects.isNull(el[5])) {
            setSchCompleteDate(new Date(((Timestamp) el[5]).getTime()));
        }
        if (!Objects.isNull(el[6])) {
            setJobdate(new Date(((Timestamp) el[6]).getTime()));
        }
    }
}