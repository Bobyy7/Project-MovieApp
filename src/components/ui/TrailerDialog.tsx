import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { TrailerType } from "@/data/MovieType";

export const TrailerDialog = ({
  trailer,
}: {
  trailer: TrailerType | undefined;
}) => {
  return (
    <Dialog>
      <DialogTrigger>Watch Trailer</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Trailer </DialogTitle>
          <iframe
            width="669"
            height="376"
            src={`https://www.youtube.com/embed/${trailer?.key}`}
          ></iframe>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};
