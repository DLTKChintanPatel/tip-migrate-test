// LINT_TAG 4E7D993780A180A6F1F2839E5AC6E738D9CDFEF8005DAF7A5BC05F8913DAF55A
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWorkOrders;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.util.Date;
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
        if (!Objects.isNull(el[4])) {
            setOrderQty(BigDecimal.valueOf(((Number) el[4]).longValue()));
        }
        if (!Objects.isNull(el[5])) {
            setSchCompleteDate(new Date(((Timestamp) el[5]).getTime()));
        }
        if (!Objects.isNull(el[6])) {
            setJobdate(new Date(((Timestamp) el[6]).getTime()));
        }
    }
}