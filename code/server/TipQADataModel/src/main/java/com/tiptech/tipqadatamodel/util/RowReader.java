package com.tiptech.tipqadatamodel.util;

import java.math.BigDecimal;
import java.util.Date;

/**
 * Helper class for reading values from query result Object[] arrays.
 * Provides type-safe sequential access to array elements with automatic index tracking
 * and null-safe value conversions.
 *
 * <p>Usage example:
 * <pre>
 * Object[] row = queryResult.get(0);
 * RowReader r = RowReader.of(row);
 * dto.setId(r.nextLong());
 * dto.setName(r.nextString());
 * dto.setAmount(r.nextBigDecimalOrZero());
 * </pre>
 */
public class RowReader {
    private final Object[] row;
    private int index = 0;

    private RowReader(Object[] row, int startIndex) {
        this.row = row;
        this.index = startIndex;
    }

    public static RowReader of(Object[] row) {
        return new RowReader(row, 0);
    }

    public static RowReader of(Object[] row, int startIndex) {
        return new RowReader(row, startIndex);
    }

    public int getIndex() {
        return index;
    }

    public void setIndex(int index) {
        this.index = index;
    }

    public Object next() {
        return row[index++];
    }

    public String nextString() {
        return (String) next();
    }

    public String nextValueAsString() {
        Object v = next();
        return v == null ? null : v.toString();
    }

    public String nextStringOrDefault(String def) {
        Object v = next();
        return v == null ? def : (String) v;
    }

    public Date nextDate() {
        return (Date) next();
    }

    public Long nextLong() {
        return ((Number) next()).longValue();
    }

    public Long nextLongOrNull() {
        Object v = next();
        return v == null ? null : ((Number) v).longValue();
    }

    public long nextLongOrZero() {
        Object v = next();
        return v == null ? 0L : ((Number) v).longValue();
    }

    public long nextLongOrDefault(long def) {
        Object v = next();
        return v == null ? def : ((Number) v).longValue();
    }

    public BigDecimal nextBigDecimal() {
        Object v = next();
        return v == null ? null : new BigDecimal(v.toString());
    }

    public BigDecimal nextBigDecimalOrZero() {
        Object v = next();
        return v == null ? BigDecimal.ZERO : new BigDecimal(v.toString());
    }

    public BigDecimal nextBigDecimalOrNull() {
        return (BigDecimal) next();
    }
}
