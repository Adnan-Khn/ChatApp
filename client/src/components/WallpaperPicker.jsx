import { Button, Modal } from "@heroui/react";
import { Check, Image } from "lucide-react";
import { useWallpaper } from "../context/WallpaperContext";
import { WALLPAPERS, WALLPAPER_SECTIONS } from "../data/wallpapers";

function WallpaperPicker() {
  const { wallpaperId, setWallpaperId } = useWallpaper();

  return (
    <Modal>
      <Button variant="secondary">
        <Image size={18} />
      </Button>

      <Modal.Backdrop>
        <Modal.Container size="lg">
          <Modal.Dialog>
            <Modal.CloseTrigger />

            <Modal.Header>
              <Modal.Heading>Choose Wallpaper</Modal.Heading>
            </Modal.Header>

            <Modal.Body className="max-h-[60vh] overflow-y-auto">
              <div className="flex flex-col gap-6">
                {WALLPAPER_SECTIONS.map((section) => {
                  const wallpapers = WALLPAPERS.filter(
                    (wallpaper) => wallpaper.category === section.id
                  );

                  return (
                    <section key={section.id}>
                      {/* Section heading */}
                      <div className="mb-3 flex items-center justify-between">
                        <h3 className="text-lg font-semibold">
                          {section.title}
                        </h3>

                        <span className="text-xs text-muted">
                          {wallpapers.length} wallpapers
                        </span>
                      </div>

                      {/* Wallpaper grid */}
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        {wallpapers.map((wallpaper) => {
                          const isSelected = wallpaperId === wallpaper.id;

                          return (
                            <button
                              key={wallpaper.id}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => setWallpaperId(wallpaper.id)}
                              className={`group flex cursor-pointer flex-col
                                gap-2 rounded-xl p-1 transition-all
                                duration-200
                                ${
                                  isSelected
                                    ? "ring-2 ring-accent"
                                    : "hover:bg-default/50"
                                }`}
                            >
                              {/* Wallpaper preview */}
                              <div className="relative w-full overflow-hidden rounded-lg">
                                <img
                                  src={wallpaper.url}
                                  alt={wallpaper.label}
                                  loading="lazy"
                                  className="aspect-video w-full object-cover
                                    transition-transform duration-300
                                    group-hover:scale-105"
                                />

                                {/* Selected indicator */}
                                {isSelected && (
                                  <div className="absolute right-2 top-2
                                    flex size-6 items-center justify-center
                                    rounded-full bg-accent
                                    text-accent-foreground"
                                  >
                                    <Check size={14} />
                                  </div>
                                )}
                              </div>

                              {/* Wallpaper label */}
                              <span className="w-full truncate px-1
                                text-center text-xs font-medium"
                              >
                                {wallpaper.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </section>
                  );
                })}
              </div>
            </Modal.Body>

            <Modal.Footer>
              <Button slot="close" variant="secondary">
                Done
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}

export default WallpaperPicker;