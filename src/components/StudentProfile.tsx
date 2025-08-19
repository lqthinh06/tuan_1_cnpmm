import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import heroBackground from "@/assets/hero-background.jpg";

interface StudentProfileProps {
  name?: string;
  studentId?: string;
  university?: string;
  major?: string;
}

export const StudentProfile = ({ 
  name = "Lương Quang Thịnh", 
  studentId = "22110428", 
  university = "Trường Đại học Sư phạm Kỹ Thuật",
  major = "Công nghệ Phần Mềm"
}: StudentProfileProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <Card className="max-w-xl w-full shadow-lg overflow-hidden rounded-2xl">
        {/* Hero Section */}
        <div
          className="h-40 bg-cover bg-center relative"
          style={{ backgroundImage: `url(${heroBackground})` }}
        >
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <h2 className="text-white text-2xl font-bold drop-shadow-lg">
              Giới thiệu bản thân
            </h2>
          </div>
        </div>

        {/* Content */}
        <CardContent className="p-6 space-y-4 text-center">
          <h3 className="text-xl font-semibold">{name}</h3>
          <div className="flex flex-wrap gap-2 justify-center">
            <Badge variant="secondary">MSSV: {studentId}</Badge>
            <Badge variant="outline">{major}</Badge>
          </div>
          <p className="text-gray-600">{university}</p>
        </CardContent>
      </Card>
    </div>
  );
};
