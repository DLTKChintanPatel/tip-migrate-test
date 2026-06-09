package com.tiptech.tipqadatamodel.util;

import java.math.BigDecimal;

/**
 * Single source of truth for rendering a delay expressed in MINUTES as a
 * "D days, H hrs, M min" string. Mirrors the Angular delay-time formatting used
 * by the CA grids so that the UI and the Jasper reports stay consistent.
 *
 * Days are 24-hour calendar days (1440 minutes), matching the CA List and
 * CA Action History grids.
 */
public final class DelayTimeFormatter {

    private static final long MIN_PER_HOUR = 60L;
    private static final long MIN_PER_DAY  = 24L * 60L;

    private DelayTimeFormatter() {
    }

    /**
     * @param delayMin total delay in minutes (null or negative is treated as 0)
     * @return formatted string e.g. "8 hrs, 50 min" or "1 days, 1 hrs, 30 min"
     */
    public static String format(Long delayMin) {
        long total = (delayMin == null || delayMin < 0) ? 0L : delayMin;

        long days = total / MIN_PER_DAY;
        long hrs  = (total / MIN_PER_HOUR) % 24;
        long mins = total % MIN_PER_HOUR;

        StringBuilder sb = new StringBuilder();
        if (days > 0) {
            sb.append(days).append(" days, ");
        }
        sb.append(hrs).append(" hrs, ").append(mins).append(" min");
        return sb.toString();
    }

    /**
     * Convenience overload for report fields whose minutes value is carried as a
     * {@link BigDecimal}.
     */
    public static String format(BigDecimal delayMin) {
        return format(delayMin == null ? null : delayMin.longValue());
    }
}
