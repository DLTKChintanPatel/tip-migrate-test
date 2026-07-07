package com.tiptech.tipqadatamodel.util;

import java.math.BigDecimal;
import java.math.RoundingMode;

/**
 * Single source of truth for rendering a delay expressed in MINUTES as a
 * "D days, H hrs, M min" string. Mirrors the Angular delay-time formatting used
 * by the CA grids so that the UI and the Jasper reports stay consistent.
 *
 * Days are 24-hour calendar days (1440 minutes), matching the CA List and
 * CA Action History grids.
 *
 * <p>The "D days, H hrs, M min" rendering is gated behind feature flag
 * {@code com.deltek.tip.ca.2537816} (TFS 2537816). Jasper report expressions cannot be
 * dependency-injected, so the flag value is cached in a static field, primed once at startup from
 * {@code FeatureFlagService} (see {@code CorrectiveActionReportService}) — the same "read once at
 * startup" contract as the rest of TIP's feature flags, mirroring the static-config convention used
 * by {@code ConnectionStats}. Until the flag is turned on, {@link #formatAgingDelay(Long)} and
 * {@link #formatActionDelay(Long)} reproduce the legacy display.</p>
 */
public final class DelayTimeFormatter {

    private static final long MIN_PER_HOUR = 60L;
    private static final long MIN_PER_DAY  = 24L * 60L;

    /**
     * Feature flag {@code com.deltek.tip.ca.2537816} snapshot. Defaults to {@code false} so the
     * reports keep the legacy display until the flag is turned on and the server is restarted.
     */
    private static volatile boolean newFormatEnabled = false;

    private DelayTimeFormatter() {
    }

    /** Primes the cached feature-flag value; called once at startup from the report service. */
    public static void setNewFormatEnabled(boolean enabled) {
        newFormatEnabled = enabled;
    }

    public static boolean isNewFormatEnabled() {
        return newFormatEnabled;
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

    /**
     * Feature-flag-gated formatter for the CA Aging report "Delay Time" / "Total Delay Time"
     * columns. When {@code com.deltek.tip.ca.2537816} is ON, renders "D days, H hrs, M min";
     * when OFF, reproduces the legacy display — the delay in decimal hours to two places
     * (minutes / 60, half-down), matching the value shown before TFS 2537816.
     *
     * @param delayMin total delay in minutes (null treated as 0)
     */
    public static String formatAgingDelay(Long delayMin) {
        if (newFormatEnabled) {
            return format(delayMin);
        }
        long total = (delayMin == null) ? 0L : delayMin;
        return BigDecimal.valueOf(total)
                .divide(BigDecimal.valueOf(MIN_PER_HOUR), 2, RoundingMode.HALF_DOWN)
                .toString();
    }

    /**
     * Feature-flag-gated formatter for the CA Process Report Action History "Delay" column.
     * When {@code com.deltek.tip.ca.2537816} is ON, renders "D days, H hrs, M min"; when OFF,
     * reproduces the legacy display — the raw minutes value, matching what was shown before
     * TFS 2537816. Null is rendered blank (the field is {@code isBlankWhenNull}).
     *
     * @param delayMin total delay in minutes
     */
    public static String formatActionDelay(Long delayMin) {
        if (newFormatEnabled) {
            return format(delayMin);
        }
        return delayMin == null ? null : delayMin.toString();
    }
}
