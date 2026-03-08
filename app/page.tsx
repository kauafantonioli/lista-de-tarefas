import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import {
  Plus,
  List,
  Check,
  Circle,
  Pencil,
  Trash,
  ListCheck,
  Sigma,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const Home = () => {
  return (
    <main className="w-full h-screen bg-gray-100 flex justify-center items-center">
      <Card className="w-lg p-4">
        <div className="flex gap-2">
          <Input placeholder="Adicionar tarefa..." />
          <Button className="cursor-pointer">
            <Plus />
            Adicionar
          </Button>
        </div>

        <Separator />

        <div className="flex gap-2">
          <Badge className="cursor-pointer" variant="default">
            <List />
            Todas
          </Badge>
          <Badge className="cursor-pointer" variant="outline">
            <Circle />
            Pendentes
          </Badge>
          <Badge className="cursor-pointer" variant="outline">
            <Check />
            Concluídas
          </Badge>
        </div>

        <div className="border-b">
          <div className="h-14 flex justify-between items-center border-t">
            <div className="w-1 h-full bg-green-500"></div>
            <p className="flex-1 px-2 text-sm">Estudar TypeScript</p>
            <div className="flex items-center gap-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Pencil size={18} className="cursor-pointer" />
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Editar tarefa</DialogTitle>
                  </DialogHeader>

                  <div className="flex gap-2">
                    <Input placeholder="Editar tarefa..." />
                    <Button className="cursor-pointer">Editar</Button>
                  </div>
                </DialogContent>
              </Dialog>
              <Trash size={18} className="cursor-pointer" />
            </div>
          </div>
        </div>

        <div className="flex justify-between">
          <div className="flex gap-2 items-center">
            <ListCheck size={16} />
            <p className="text-xs">Tarefas concluídas (3/3)</p>
          </div>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="outline" className="text-xs cursor-pointer">
                <Trash />
                Limpar tarefas concluídas
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  Tem certeza que deseja excluir x tarefas
                </AlertDialogTitle>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Não</AlertDialogCancel>
                <AlertDialogAction>Sim</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>

        <div className="h-2 w-full bg-gray-200 rounded-md">
          <div
            className="h-full bg-purple-500 rounded-md"
            style={{ width: "50%" }}
          ></div>
        </div>

        <div className="flex justify-end items-center gap-2">
          <Sigma size={18} />
          <p className="text-xs">3 tarefas no total</p>
        </div>
      </Card>
    </main>
  )
}

export default Home
