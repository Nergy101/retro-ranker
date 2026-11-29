import { PiQuestion } from "@preact-icons/pi";
import { Device } from "../../data/frontend/contracts/device.model.ts";
import { DeviceService as _DeviceService } from "../../data/frontend/services/devices/device.service.ts";
import { EmulationPerformance } from "../devices/emulation-performance.tsx";
import { StarRating } from "../ratings/star-rating.tsx";
import { CurrencyIcon } from "../shared/currency-icon.tsx";
import { DeviceCardActions } from "../../islands/devices/device-card-actions.tsx";
import { ProgressiveImage } from "../../islands/ProgressiveImage.tsx";
import {
  DeviceHelpers,
  getDeviceImageUrl,
} from "../../data/frontend/helpers/device.helpers.ts";

interface DeviceCardLargeProps {
  device: Device;
  isLoggedIn?: boolean;
  likes?: number;
  isLiked?: boolean;
  isFavorited?: boolean;
  showLikeButton?: boolean;
}

export function DeviceCardLarge(
  {
    device,
    isLoggedIn = false,
    likes = 0,
    isLiked = false,
    isFavorited = false,
    showLikeButton = true,
  }: DeviceCardLargeProps,
) {
  const getPriceIndicator = () => {
    if (device.pricing.discontinued) {
      return (
        <span
          data-tooltip="Discontinued"
          aria-describedby="discontinued-tooltip"
        >
          <PiQuestion aria-hidden="true" focusable="false" />
        </span>
      );
    }
    // if low its 1 dollar sign, if medium its 2 dollar signs, if high its 3 dollar signs
    if (device.pricing.category === "low") {
      return (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            flexDirection: "column",
          }}
        >
          <CurrencyIcon currencyCode={device.pricing.currency} />
          <span
            style={{ fontSize: "0.6rem", color: "var(--pico-muted-color)" }}
          >
            {device.pricing.range?.min === device.pricing.range?.max
              ? device.pricing.range?.min
              : `${device.pricing.range?.min} - ${device.pricing.range?.max}`}
          </span>
        </div>
      );
    } else if (device.pricing.category === "mid") {
      return (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            flexDirection: "column",
          }}
        >
          <span style={{ display: "flex", alignItems: "center" }}>
            <CurrencyIcon currencyCode={device.pricing.currency} />
            <CurrencyIcon currencyCode={device.pricing.currency} />
          </span>
          <span
            style={{ fontSize: "0.6rem", color: "var(--pico-muted-color)" }}
          >
            {device.pricing.range?.min === device.pricing.range?.max
              ? device.pricing.range?.min
              : `${device.pricing.range?.min} - ${device.pricing.range?.max}`}
          </span>
        </div>
      );
    } else if (device.pricing.category === "high") {
      return (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            flexDirection: "column",
          }}
        >
          <span style={{ display: "flex", alignItems: "center" }}>
            <CurrencyIcon currencyCode={device.pricing.currency} />
            <CurrencyIcon currencyCode={device.pricing.currency} />
            <CurrencyIcon currencyCode={device.pricing.currency} />
          </span>
          <span
            style={{ fontSize: "0.6rem", color: "var(--pico-muted-color)" }}
          >
            {device.pricing.range?.min === device.pricing.range?.max
              ? device.pricing.range?.min
              : `${device.pricing.range?.min} - ${device.pricing.range?.max}`}
          </span>
        </div>
      );
    }
  };

  return (
    <article class="device-search-card device-card">
      <header class="device-card-header device-card-header-row">
        <ProgressiveImage
          loading="lazy"
          src={getDeviceImageUrl(device)}
          width={100}
          height={100}
          alt={device.image?.alt ?? "A device image"}
          className="device-card-image"
          style={{
            viewTransitionName: `device-image-${device.name.sanitized}`,
            objectFit: "contain",
            objectPosition: "center",
          }}
        />
        <hgroup class="device-card-hgroup">
          <strong
            data-tooltip={device.name.normalized != device.name.raw
              ? device.name.raw
              : undefined}
            data-placement="bottom"
          >
            <span style={{ color: "var(--pico-primary)" }}>
              {device.name.normalized}
            </span>
          </strong>
          <span
            style={{ fontSize: "0.6rem", color: "var(--pico-contrast)" }}
            data-tooltip={device.brand.raw === device.brand.normalized
              ? undefined
              : device.brand.raw}
          >
            {device.brand.normalized}
          </span>
          <div class="device-card-rating-row">
            <div style={{ display: "flex", justifyContent: "center" }}>
              <StarRating device={device} />
            </div>
          </div>

          <div class="device-card-stats">
            <div class="device-card-price-container">
              {!device.pricing.discontinued && device.pricing.average
                ? (
                  <div
                    class="device-card-price-indicator"
                    data-tooltip={device.pricing.range?.min ===
                        device.pricing.range?.max
                      ? `${device.pricing.range?.min} ${device.pricing.currency}`
                      : `${device.pricing.range?.min}-${device.pricing.range?.max} ${device.pricing.currency}`}
                  >
                    {getPriceIndicator()}
                  </div>
                )
                : (
                  <div
                    class="device-card-price-indicator"
                    data-tooltip="unavailable"
                    aria-describedby="no-pricing-tooltip"
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        flexDirection: "column",
                      }}
                    >
                      <span style={{ display: "flex", alignItems: "center" }}>
                        <CurrencyIcon currencyCode="USD" />
                        <PiQuestion aria-hidden="true" focusable="false" />
                      </span>
                      <span
                        style={{
                          fontSize: "0.6rem",
                          color: "var(--pico-muted-color)",
                        }}
                      >
                        {"\u00A0"}
                      </span>
                    </div>
                  </div>
                )}
            </div>
            <div
              class="device-card-os-icons"
              data-tooltip={device.os.list.join(", ") === "?"
                ? "No OS information available"
                : device.os.list.join(", ")}
              aria-describedby="os-icons-tooltip"
              style={{
                display: "flex",
                alignItems: "center",
                flexDirection: "column",
                justifyContent: "center",
                height: "100%",
              }}
            >
              {device.os.icons.map((icon, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <span aria-hidden="true">
                    {DeviceHelpers.getOsIconComponent(icon)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </hgroup>
      </header>
      <div style={{ overflowY: "hidden", overflowX: "hidden" }}>
        <EmulationPerformance
          device={device}
          tooltipUseShortSystemName={true}
          useRatingDescription={false}
          hideLikeButton={true}
          hideCommunityStats={true}
          user={null}
          likes={null}
          isLiked={false}
          userFavorited={false}
        />
        <DeviceCardActions
          deviceId={device.id}
          isLoggedIn={isLoggedIn}
          likes={likes}
          isLiked={isLiked}
          isFavorited={isFavorited}
          showLikeButton={showLikeButton}
        />
      </div>
      {/* Accessibility tooltips */}
      <span id="discontinued-tooltip" class="sr-only">
        Device is discontinued
      </span>
      <span id="no-pricing-tooltip" class="sr-only">unavailable</span>
      <span id="os-icons-tooltip" class="sr-only">
        {device.os.list.join(", ") === "?"
          ? "No OS information available"
          : device.os.list.join(", ")}
      </span>
    </article>
  );
}
