import { Button, Modal } from "@heroui/react";
import { Check, Palette, Sun, Moon } from "lucide-react";

import { useTheme } from "../context/ThemeContext";
import { HERO_UI_THEME_PRESETS } from "../data/hero-theme-preset";

function ThemePresetPicker() {
  const { theme, setTheme, themePreset, setThemePreset } = useTheme();

  return (
    <Modal>
      {/* Modal trigger */}
      <Button variant="secondary">
        <Palette size={18} />
      </Button>

      <Modal.Backdrop>
        <Modal.Container size="lg">
          <Modal.Dialog>
            <Modal.CloseTrigger />

            <Modal.Header>
              <Modal.Heading>Appearance</Modal.Heading>
            </Modal.Header>

            <Modal.Body className="max-h-[65vh] overflow-y-hidden">
              <div className="flex flex-col gap-6">
                {/* Appearance mode */}
                <section>
                  <h3 className="mb-3 text-lg font-semibold">
                    Appearance Mode
                  </h3>

                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: "light", label: "Light", icon: Sun },
                      { id: "dark", label: "Dark", icon: Moon },
                    ].map(({ id, label, icon: Icon }) => {
                      const isSelected = theme === id;

                      return (
                        <button
                          key={id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setTheme(id)}
                          className={`flex cursor-pointer flex-col
                            items-center gap-3 rounded-xl border
                            p-5 transition-all duration-200
                            ${
                              isSelected
                                ? "border-accent ring-1 ring-accent"
                                : "border-default hover:bg-default/50"
                            }`}
                        >
                          <Icon size={24} />

                          <span className="text-sm font-medium">{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Theme presets */}
                <section>
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Theme Presets</h3>

                    <span className="text-xs text-muted">
                      {HERO_UI_THEME_PRESETS.length} presets
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                    {HERO_UI_THEME_PRESETS.map((preset) => {
                      const isSelected = themePreset === preset.id;

                      return (
                        <button
                          key={preset.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setThemePreset(preset.id)}
                          className={`group flex cursor-pointer
                            flex-col items-center gap-2 rounded-xl
                            p-2 transition-all duration-200
                            ${
                              isSelected
                                ? "ring-2 ring-accent"
                                : "hover:bg-default/50"
                            }`}
                        >
                          {/* Gradient preview */}
                          <div className="relative w-full overflow-hidden rounded-lg">
                            <div
                              style={{ background: preset.swatch }}
                              className="aspect-4/3 w-full
                                transition-transform duration-300
                                group-hover:scale-105"
                            />

                            {/* Selected indicator */}
                            {isSelected && (
                              <div
                                className="absolute right-2 top-2
                                flex size-6 items-center justify-center
                                rounded-full bg-white text-black shadow-md"
                              >
                                <Check size={14} />
                              </div>
                            )}
                          </div>

                          {/* Preset label */}
                          <span
                            className="w-full truncate text-center
                            text-xs font-medium"
                          >
                            {preset.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              </div>
            </Modal.Body>

            <Modal.Footer>
              <Button
                variant="secondary"
                onPress={() => setThemePreset("default")}
              >
                Reset Preset
              </Button>

              <Button slot="close">Done</Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}

export default ThemePresetPicker;
