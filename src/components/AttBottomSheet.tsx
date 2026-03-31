import '../styles/design-system-v2.css';

const imgFrame = "https://www.figma.com/api/mcp/asset/0b670504-94ee-468e-93ca-3b3554ff8684";
const imgShape = "https://www.figma.com/api/mcp/asset/95ae4900-2355-443d-bbab-342934909ad8";

type TopStyleProps = {
  className?: string;
  style?: React.CSSProperties;
};

function TopStyle({ style }: TopStyleProps) {
  return (
    <div
      style={{
        backgroundColor: 'var(--gray-scale-white)',
        height: 12,
        overflow: 'hidden',
        width: 375,
        ...style,
      }}
      data-node-id="4918:4661"
    />
  );
}

export default function AttBottomSheet() {
  return (
    <div
      style={{
        backgroundColor: 'var(--gray-scale-gray-50)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-end',
        position: 'relative',
        width: '100%',
        height: '100%',
      }}
      data-name="ATT 바텀시트 시안 (DS 적용)"
      data-node-id="5987:2973"
    >
      {/* Dim Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'var(--dim-overlay)',
        }}
        data-name="Dim Overlay"
        data-node-id="5987:2974"
      />

      {/* Bottom Sheet */}
      <div
        style={{
          backgroundColor: 'var(--gray-scale-white)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          overflow: 'hidden',
          paddingTop: 12,
          position: 'relative',
          borderRadius: '20px 20px 0 0',
          boxShadow: 'var(--shadow-bottom-sheet)',
          flexShrink: 0,
          width: 375,
        }}
        data-name="Bottom Sheet"
        data-node-id="5987:2975"
      >
        {/* Handle */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            paddingBottom: 20,
            flexShrink: 0,
            width: '100%',
          }}
          data-name="Handle"
          data-node-id="5987:2976"
        >
          <div
            style={{
              backgroundColor: 'var(--gray-scale-gray-200)',
              height: 4,
              borderRadius: 2,
              flexShrink: 0,
              width: 36,
            }}
            data-node-id="5987:2977"
          />
        </div>

        {/* Content */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            overflow: 'hidden',
            padding: '0 20px',
            flexShrink: 0,
            width: '100%',
            boxSizing: 'border-box',
          }}
          data-name="Content"
          data-node-id="5987:2978"
        >
          {/* Chip Wrap */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              paddingBottom: 16,
              flexShrink: 0,
              width: '100%',
            }}
            data-name="Chip Wrap"
            data-node-id="5987:2979"
          >
            <div
              style={{
                backgroundColor: 'var(--primary-color-purple-50)',
                display: 'flex',
                gap: 6,
                alignItems: 'center',
                justifyContent: 'center',
                padding: '6px 12px',
                borderRadius: 16,
                flexShrink: 0,
                fontFamily: 'var(--font-family-base)',
                fontSize: 'var(--text-chip-font-size)',
                lineHeight: 'var(--text-chip-line-height)',
                whiteSpace: 'nowrap',
              }}
              data-name="Chip"
              data-node-id="5987:2980"
            >
              <span style={{ flexShrink: 0 }} data-node-id="5987:2981">
                🫛
              </span>
              <span
                style={{
                  fontWeight: 'var(--text-chip-font-weight)' as any,
                  color: 'var(--text-chip-color)',
                  flexShrink: 0,
                }}
                data-node-id="5987:2982"
              >
                광고 보기 전 설정이 필요해요
              </span>
            </div>
          </div>

          {/* Title */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              overflow: 'hidden',
              paddingBottom: 8,
              flexShrink: 0,
              width: '100%',
            }}
            data-name="Title"
            data-node-id="5987:2983"
          >
            <div
              style={{
                fontFamily: 'var(--font-family-base)',
                fontWeight: 'var(--text-title-font-weight)' as any,
                fontSize: 'var(--text-title-font-size)',
                lineHeight: 'var(--text-title-line-height)',
                color: 'var(--text-title-color)',
                textAlign: 'center',
                whiteSpace: 'nowrap',
              }}
              data-node-id="5987:2984"
            >
              <p style={{ margin: 0 }}>맞춤 광고를 보려면</p>
              <p style={{ margin: 0 }}>추적 허용이 필요해요</p>
            </div>
          </div>

          {/* Description */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              overflow: 'hidden',
              paddingBottom: 4,
              flexShrink: 0,
              width: '100%',
            }}
            data-name="Description"
            data-node-id="5987:2985"
          >
            <div
              style={{
                fontFamily: 'var(--font-family-base)',
                fontWeight: 'var(--text-body-font-weight)' as any,
                fontSize: 'var(--text-body-font-size)',
                lineHeight: 'var(--text-body-line-height)',
                color: 'var(--text-body-color)',
                textAlign: 'center',
                whiteSpace: 'nowrap',
              }}
              data-node-id="5987:2986"
            >
              <p style={{ margin: 0 }}>추적을 허용하면 맞춤 광고가 제공돼요.</p>
              <p style={{ margin: 0 }}>더 많은 완두콩을 받을 수 있어요!</p>
            </div>
          </div>

          {/* Illustration */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              padding: '20px 0 16px',
              flexShrink: 0,
              width: '100%',
            }}
            data-name="Illustration"
            data-node-id="5987:2987"
          >
            <div
              style={{
                backgroundColor: 'var(--gray-scale-gray-50)',
                border: '1.5px solid var(--gray-scale-gray-200)',
                display: 'flex',
                flexDirection: 'column',
                height: 120,
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                padding: '28px 20px 16px',
                borderRadius: 20,
                flexShrink: 0,
                width: 180,
                boxSizing: 'border-box',
                position: 'relative',
              }}
              data-name="Phone Mockup"
              data-node-id="5987:2988"
            >
              {/* Notch */}
              <div
                style={{
                  position: 'absolute',
                  backgroundColor: 'var(--gray-scale-gray-200)',
                  height: 4,
                  left: 68.5,
                  borderRadius: 2,
                  top: 6.5,
                  width: 40,
                }}
                data-node-id="5987:2989"
              />

              {/* Toggle Row */}
              <div
                style={{
                  backgroundColor: 'var(--gray-scale-white)',
                  display: 'flex',
                  height: 1,
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  overflow: 'hidden',
                  padding: '10px 12px 10px 14px',
                  borderRadius: 10,
                  boxShadow: 'var(--shadow-card)',
                  flexShrink: 0,
                  width: 140,
                }}
                data-name="Toggle Row"
                data-node-id="5987:2990"
              >
                <span
                  style={{
                    fontFamily: 'var(--font-family-base)',
                    fontWeight: 'var(--text-small-font-weight)' as any,
                    fontSize: 'var(--text-small-font-size)',
                    lineHeight: 'var(--text-small-line-height)',
                    color: 'var(--text-small-color)',
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                  data-node-id="5987:2991"
                >
                  추적 허용
                </span>
                <div
                  style={{ height: 20, flexShrink: 0, width: 16, position: 'relative' }}
                  data-node-id="5987:2992"
                >
                  <img
                    alt=""
                    style={{
                      position: 'absolute',
                      display: 'block',
                      maxWidth: 'none',
                      width: '100%',
                      height: '100%',
                    }}
                    src={imgFrame}
                  />
                </div>
              </div>

              {/* Finger Emoji */}
              <span
                style={{
                  position: 'absolute',
                  fontSize: 20,
                  left: 126.5,
                  top: 74.5,
                  whiteSpace: 'nowrap',
                }}
                data-node-id="5987:2994"
              >
                👆
              </span>
            </div>
          </div>

          {/* Info Card */}
          <div
            style={{
              backgroundColor: 'var(--gray-scale-gray-50)',
              display: 'flex',
              gap: 10,
              alignItems: 'flex-start',
              overflow: 'hidden',
              padding: '14px 16px',
              borderRadius: 12,
              flexShrink: 0,
              width: '100%',
              boxSizing: 'border-box',
            }}
            data-name="Info Card"
            data-node-id="5987:2995"
          >
            <div
              style={{
                backgroundColor: 'var(--primary-color-purple-100)',
                display: 'flex',
                height: 22,
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                borderRadius: 11,
                flexShrink: 0,
              }}
              data-node-id="5987:2996"
            >
              <span
                style={{ fontSize: 11, flexShrink: 0, whiteSpace: 'nowrap' }}
                data-node-id="5987:2997"
              >
                💡
              </span>
            </div>
            <div
              style={{
                flex: '1 0 0',
                fontFamily: 'var(--font-family-base)',
                fontWeight: 'var(--text-caption-font-weight)' as any,
                fontSize: 'var(--text-caption-font-size)',
                lineHeight: 'var(--text-caption-line-height)',
                color: 'var(--text-caption-color)',
                minHeight: 1,
                minWidth: 1,
              }}
              data-node-id="5987:2998"
            >
              <p style={{ margin: 0 }}>{`설정 페이지에서 '추적 허용'을 켜주세요.`}</p>
              <p style={{ margin: 0 }}>개인정보는 광고 맞춤에만 사용돼요.</p>
            </div>
          </div>
        </div>

        {/* Action Area (DS) */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            flexShrink: 0,
            width: '100%',
          }}
          data-name="Action Area (DS)"
          data-node-id="5987:2999"
        >
          <TopStyle />

          <div
            style={{
              backgroundColor: 'var(--gray-scale-white)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              flexShrink: 0,
              width: '100%',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                padding: '0 20px',
                flexShrink: 0,
                width: '100%',
                boxSizing: 'border-box',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  alignItems: 'center',
                  flexShrink: 0,
                  width: 335,
                }}
              >
                {/* CTA Button */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    width: '100%',
                  }}
                >
                  <div
                    style={{
                      backgroundColor: 'var(--primary-color-purple-500)',
                      display: 'flex',
                      flex: '1 0 0',
                      gap: 4,
                      height: 52,
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0 20px',
                      borderRadius: 10,
                      minHeight: 1,
                      minWidth: 1,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-family-base)',
                        fontWeight: 'var(--text-button-font-weight)' as any,
                        fontSize: 'var(--text-button-font-size)',
                        lineHeight: 'var(--text-button-line-height)',
                        color: 'var(--text-button-color)',
                        whiteSpace: 'nowrap',
                        flexShrink: 0,
                      }}
                    >
                      설정하러 가기
                    </span>
                  </div>
                </div>

                {/* Secondary Caption */}
                <div
                  style={{
                    height: 16,
                    flexShrink: 0,
                    width: 127,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-family-base)',
                      fontWeight: 'var(--text-button-caption-font-weight)' as any,
                      fontSize: 'var(--text-button-caption-font-size)',
                      lineHeight: 'var(--text-button-caption-line-height)',
                      color: 'var(--text-button-caption-color)',
                      textAlign: 'center',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    다음에 할게요
                  </span>
                </div>
              </div>
            </div>

            {/* Home Bar */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                height: 34,
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                width: '100%',
              }}
            >
              <div
                style={{
                  height: 34,
                  flexShrink: 0,
                  width: '100%',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    bottom: 8,
                    height: 5,
                    left: '32.13%',
                    right: '32.13%',
                  }}
                >
                  <img
                    alt=""
                    style={{
                      position: 'absolute',
                      display: 'block',
                      maxWidth: 'none',
                      width: '100%',
                      height: '100%',
                    }}
                    src={imgShape}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
